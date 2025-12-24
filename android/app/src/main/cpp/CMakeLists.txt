cmake_minimum_required(VERSION 3.10.2)
project(paddle_light)

# Build your shared library
add_library(paddle_light_api_shared SHARED
    paddle_light_api.cc
)

# Enforce C++17 globally
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Add linker flag for Play Store 16 KB alignment (guarded so it won't break older linkers)
include(CheckCXXCompilerFlag)
check_cxx_compiler_flag("-Wl,--enable-segment-page-size=16" LINK_PAGE_OK)
 
# Strip symbols in release builds
set(CMAKE_C_FLAGS_RELEASE "${CMAKE_C_FLAGS_RELEASE} -s")
set(CMAKE_CXX_FLAGS_RELEASE "${CMAKE_CXX_FLAGS_RELEASE} -s")

# Find Android system libraries
find_library(log-lib log)
find_library(android-lib android)
find_library(cpp_shared c++_shared)

# Link everything together
target_link_libraries(paddle_light_api_shared
    ${log-lib}
    ${android-lib}
    ${cpp_shared}
)
    